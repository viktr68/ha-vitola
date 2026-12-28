// The "Find a cigar" box on the humidor and Smoke one cards (SPEC §9a).

import { css, html } from "lit";
import { t } from "./i18n/index.ts";

export const searchBox = (query: string, typed: (query: string) => void) => html`<input
  class="find"
  type="search"
  .value=${query}
  placeholder=${t("humidors.search")}
  aria-label=${t("humidors.search")}
  @input=${(e: InputEvent) => typed((e.target as HTMLInputElement).value)}
/>`;

export const searchStyles = css`
  .find {
    display: block;
    width: 100%;
    box-sizing: border-box;
    margin: 6px 0;
    padding: 8px 10px;
    font: inherit;
    /* 16px: an iPhone zooms the page in on a smaller field. */
    font-size: 16px;
    color: var(--primary-text-color);
    background: var(--input-fill-color, var(--secondary-background-color));
    border: 1px solid var(--divider-color);
    border-radius: 8px;
  }
`;
