// How one cigar looks on the guest menu (SPEC §13.6), set like the print list's menu (§8b). Shared by the guest
// page and the Menu card, so it draws with plain elements and no inline `style`, which the page's policy refuses.

import { html, nothing, type TemplateResult } from "lit/html.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { cigarSvg, frameFor } from "./cigar-shape.ts";
import type { MenuData, MenuEntry } from "./guest-picker.ts";
import { t, tMaybe } from "./i18n/index.ts";

export const ENTRY_CSS = `
.brand { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; color: var(--soft); }
.cigar { font-size: 1.2rem; line-height: 1.3; }
.facts { font-style: italic; font-size: .95rem; color: var(--soft); }
.goes { font-size: .95rem; margin-top: .2rem; }
.scores { font-size: .95rem; margin-top: .2rem; color: var(--gold); }
.drawing { max-width: 22rem; margin: .4rem 0 .1rem; }
.drawing svg { display: block; width: 100%; height: auto; }
`;

/** The drawing's inline styles as attributes, which mean the same and are allowed. */
export const plainSvg = (svg: string): string =>
  svg.replace(/ style="([^"]*)"/g, (_whole, css: string) =>
    css
      .split(";")
      .filter(Boolean)
      .map((rule) => ` ${rule.slice(0, rule.indexOf(":"))}="${rule.slice(rule.indexOf(":") + 1)}"`)
      .join(""),
  );

const round = (n: number, places: number): number => Math.round(n * 10 ** places) / 10 ** places;

export function sizeLine(entry: MenuEntry, inches: boolean): string {
  const { length_mm: length, ring_gauge: gauge } = entry;
  return [
    length == null ? "" : inches ? `${round(length / 25.4, 2)}″` : `${round(length, 0)} mm`,
    gauge == null ? "" : t("guestMenu.ring", { gauge }),
  ]
    .filter(Boolean)
    .join(" × ");
}

export const strengthName = (strength: string | null): string => (strength ? (tMaybe(`guestMenu.strength_${strength}`) ?? "") : "");

/** 0–100 on the household's scale: "92", "9.2", "4.5 ★". */
export function scoreLine(score: number, scale: string): string {
  const value = round((score * Number(scale)) / 100, scale === "100" ? 0 : 1);
  return scale === "5" ? `${value} ★` : String(value);
}

function scores(entry: MenuEntry, data: MenuData): string {
  const p = entry.published;
  return [
    entry.score == null ? "" : t("guestMenu.ourScore", { score: scoreLine(entry.score, data.score_scale) }),
    p ? [`${p.source || t("guestMenu.published")} ${p.score}`, p.year ? `(${p.year})` : ""].filter(Boolean).join(" ") : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

export function entryText(entry: MenuEntry, data: MenuData): TemplateResult {
  const facts = [sizeLine(entry, data.inches), entry.wrapper, strengthName(entry.strength), entry.country].filter(Boolean).join(" · ");
  const drawing = cigarSvg(entry, { frame: frameFor(data.entries) });
  const line = scores(entry, data);
  return html`<p class="brand">${entry.brand}</p>
    ${entry.cigar ? html`<p class="cigar">${entry.cigar}</p>` : nothing}
    ${facts ? html`<p class="facts">${facts}</p>` : nothing}
    ${drawing ? html`<div class="drawing">${unsafeHTML(plainSvg(drawing))}</div>` : nothing}
    ${entry.goes_with.length ? html`<p class="goes">${t("guestMenu.goesWith", { drinks: entry.goes_with.join(", ") })}</p>` : nothing}
    ${line ? html`<p class="scores">${line}</p>` : nothing}`;
}
