// Now smoking card (SPEC §9a): the smokes going now (§9d), with the time since
// each was lit and the third being smoked. A row opens the smoke in the panel.

import { define } from "./define";
import { html, css, nothing } from "lit";
import { cigarPhotoId, type Hass, type Index, type Session } from "./api";
import { on } from "./card-options.ts";
import { VitolaCard, VitolaCardEditor, type BaseConfig } from "./card-base";
import { cigarName, enumLabel, t } from "./format";
import { navigate, type Route } from "./nav";

interface NowCardConfig extends BaseConfig {
  only_mine?: boolean;
  show_lit?: boolean;
  show_third?: boolean;
}

/** The third being smoked now. */
const thirdOf = (s: Session) => (s.thirds_at.final ? "final" : s.thirds_at.second ? "second" : "first");

/** "7 min", "1 h 12 min" */
function elapsed(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return m < 60 ? t("card.nowMinutes", { minutes: m }) : t("card.nowHours", { hours: Math.floor(m / 60), minutes: m % 60 });
}

/** The person's name for an HA user id, from the person entities. */
function personName(hass: Hass, userId: string | null): string {
  if (!userId) return "";
  const person = Object.values(hass.states).find(
    (s) => s.entity_id.startsWith("person.") && s.attributes.user_id === userId,
  );
  return person?.attributes.friendly_name ?? "";
}

class VitolaNowSmokingCard extends VitolaCard<NowCardConfig> {
  private _tick?: number;

  static getConfigElement() {
    return document.createElement("vitola-now-smoking-card-editor");
  }

  static getStubConfig(): Partial<NowCardConfig> {
    return { show_link: false };
  }

  protected defaults() {
    return { only_mine: false };
  }

  protected defaultTitle() {
    return t("card.nowTitle");
  }

  getCardSize() {
    return 2;
  }

  connectedCallback() {
    super.connectedCallback();
    // The time since lit moves on without any data change.
    this._tick = window.setInterval(() => this.requestUpdate(), 30_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._tick);
  }

  private sessions(index: Index): Session[] {
    const all = this._config.only_mine ? index.sessionsFor(this.hass.user?.id) : (index.data.sessions ?? []);
    return [...all].sort((a, b) => a.started_at.localeCompare(b.started_at));
  }

  /** One smoke: that smoke; none or several: the Journal. */
  protected titleRoute(index: Index): Route {
    const sessions = this.sessions(index);
    return sessions.length === 1 ? { view: "smoke", id: sessions[0].id } : { view: "journal" };
  }

  protected body(index: Index) {
    const sessions = this.sessions(index);
    if (!sessions.length) return html`<div class="muted">${t("card.nowNothing")}</div>`;
    const people = new Set(sessions.map((s) => s.smoked_by ?? "")).size > 1;
    const now = Date.now();
    const language = this.hass.locale?.language || this.hass.language;
    return sessions.map((s) => {
      const open = () => navigate(this, { view: "smoke", id: s.id });
      const lit = new Date(s.started_at);
      const facts = [
        people ? personName(this.hass, s.smoked_by) : "",
        on(this._config.show_lit) ? t("card.nowLit", { time: lit.toLocaleTimeString(language, { hour: "numeric", minute: "2-digit" }) }) : "",
        on(this._config.show_third) ? t("card.nowThird", { third: enumLabel("third", thirdOf(s)) }) : "",
      ].filter(Boolean);
      return html`<div
        class="line tap"
        role="button"
        tabindex="0"
        @click=${open}
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && open()}
      >
        ${this.thumb(cigarPhotoId(index.cigars.get(s.cigar_id)))}
        <div class="grow">
          <div class="name">${cigarName(index.cigars.get(s.cigar_id))}</div>
          ${facts.length ? html`<div class="muted one">${facts.join(" · ")}</div>` : nothing}
        </div>
        <span class="score">${elapsed(now - lit.getTime())}</span>
      </div>`;
    });
  }

  static styles = [
    VitolaCard.styles,
    css`
      .tap {
        border-radius: 6px;
      }
      .score {
        font-size: 16px;
      }
    `,
  ];
}
define("vitola-now-smoking-card", VitolaNowSmokingCard);

class VitolaNowSmokingCardEditor extends VitolaCardEditor<NowCardConfig> {
  protected fields() {
    return html`
      ${this.text("title", t("card.editorTitle"), t("card.nowTitle"))}
      ${this.check("only_mine", t("card.nowOnlyMine"), false)}
      ${this.shows(
        this.check("show_photos", t("card.showPhoto")),
        this.check("show_lit", t("card.showLit")),
        this.check("show_third", t("card.showThird")),
        this.linkCheck(),
      )}
      <p class="hint">${t("card.nowVisibilityHint")}</p>
    `;
  }
}
define("vitola-now-smoking-card-editor", VitolaNowSmokingCardEditor);
