// The Menu card (SPEC §13.6, §9a): tonight's cigars as guests see them, for a tablet that is signed in. The server
// builds it from the same fixed list as the guest page (`vitola/guest_page/view`); no guest page need run.

import { define } from "./define";
import { html, css, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import type { Index } from "./api";
import { VitolaCard, VitolaCardEditor, errorOf, type BaseConfig } from "./card-base";
import { t } from "./format";
import { guestHostApi } from "./guest/host-api.ts";
import { ENTRY_CSS, entryText } from "./guest-entry.ts";
import type { MenuData } from "./guest-picker.ts";
import { language } from "./i18n/index.ts";
import { messageText } from "./i18n/messages.ts";
import type { Route } from "./nav";
import { unsafeCSS } from "lit";

interface MenuCardConfig extends BaseConfig {
  humidors?: string[];
  min_sticks?: number;
  /** The household's average and any published rating; off when unset, as on the guest page. */
  show_score?: boolean;
}

const title = () => messageText({ key: "guest.title" });

class VitolaMenuCard extends VitolaCard<MenuCardConfig> {
  static properties = {
    _menu: { state: true },
    _askError: { state: true },
  };
  _menu?: MenuData;
  _askError = "";
  private _ask = 0;

  static getConfigElement() {
    return document.createElement("vitola-menu-card-editor");
  }

  static getStubConfig(): Partial<MenuCardConfig> {
    return { show_link: false };
  }

  protected defaults() {
    return {};
  }

  protected defaultTitle() {
    return title();
  }

  protected titleRoute(index: Index): Route | undefined {
    return index.readOnly ? undefined : { view: "guest" };
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  setConfig(config: MenuCardConfig) {
    super.setConfig(config);
    if (this._index) void this.ask();
  }

  protected indexChanged() {
    void this.ask();
  }

  private async ask() {
    const ask = ++this._ask;
    const c = this._config;
    // Humidors no longer in Vitola are dropped; with none left it is all of them.
    const humidors = (c.humidors ?? []).filter((id) => this._index?.humidors.has(id));
    const options = { humidor_ids: humidors.length ? humidors : null, min_sticks: c.min_sticks ?? 1, show_score: c.show_score === true };
    try {
      const menu = await guestHostApi.view<MenuData>(this.hass, options, language());
      if (ask !== this._ask) return;
      this._menu = menu;
      this._askError = "";
    } catch (err) {
      if (ask === this._ask) this._askError = errorOf(err);
    }
  }

  protected body(_index: Index) {
    if (this._askError) return html`<div class="muted">${this._askError}</div>`;
    const menu = this._menu;
    if (!menu) return html`<div class="muted">${t("common.loading")}</div>`;
    if (!menu.entries.length) return html`<div class="muted">${t("card.menuNothing")}</div>`;
    return html`<div class="entries">
      ${repeat(
        menu.entries,
        (e) => e.id,
        (e) => html`<div class="entry">
          ${this._config.show_photos !== false && e.photo_id
            ? html`<vitola-photo class="picture" .hass=${this.hass} .photoId=${e.photo_id}></vitola-photo>`
            : nothing}
          <div class="grow">${entryText(e, menu)}</div>
        </div>`,
      )}
    </div>`;
  }

  static styles = [
    VitolaCard.styles,
    unsafeCSS(ENTRY_CSS),
    css`
      :host {
        --soft: var(--secondary-text-color);
        --gold: var(--primary-text-color);
      }
      .entries {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        column-gap: 24px;
      }
      .entry {
        display: flex;
        gap: 14px;
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .entry p {
        margin: 0;
      }
      .picture {
        width: 72px;
        height: 72px;
        flex: none;
        pointer-events: none;
        border-radius: 6px;
        overflow: hidden;
      }
    `,
  ];
}
define("vitola-menu-card", VitolaMenuCard);

class VitolaMenuCardEditor extends VitolaCardEditor<MenuCardConfig> {
  protected fields() {
    const humidors = this.humidors();
    return html`
      ${this.text("title", t("card.editorTitle"), title())}
      ${humidors.length > 1
        ? this.ticks(
            "humidors",
            t("card.editorHumidors"),
            humidors.map((h) => [h.id, h.name]),
          )
        : nothing}
      ${this.select<number>("min_sticks", t("card.menuMinSticks"), [1, 2, 3, 5, 10].map((n) => [n, String(n)] as [number, string]), 1)}
      ${this.shows(this.check("show_photos", t("card.showPhoto")), this.check("show_score", t("card.menuScore"), false), this.linkCheck())}
    `;
  }
}
define("vitola-menu-card-editor", VitolaMenuCardEditor);
