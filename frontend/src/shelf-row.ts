// A shelf's cigars standing side by side, drawn to scale (SPEC §9l, "Side by side").
//
//   <vitola-shelf-row .hass .index .lines>   lines: what stands there, with the compartment each is in

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import type { Cigar, Hass, Index } from "./api";
import { LEAF_URL } from "./cigar-drawing";
import { cigarSvg, drawable, standingBox, standingScale, type Drawable } from "./cigar-shape";
import { sizeText, t } from "./format";
import type { ShelfLine } from "./layout";
import { navigate } from "./nav";
import { shared } from "./styles";

export interface StandingLine {
  line: ShelfLine;
  /** The compartment it is in; "" for none. */
  spot: string;
}

export class VitolaShelfRow extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    lines: { attribute: false },
  };
  hass!: Hass;
  index!: Index;
  lines: StandingLine[] = [];

  render() {
    const shown = this.lines.flatMap(({ line, spot }) => {
      const cigar = this.index.cigars.get(line.cigarId);
      return drawable(cigar) ? [{ line, spot, cigar: cigar as Cigar & Drawable }] : [];
    });
    const scale = standingScale(shown.map(({ cigar }) => cigar));
    const tallest = Math.max(0, ...shown.map(({ cigar }) => standingBox(cigar).height)) * scale;
    return html`<div class="shelf">
      ${shown.map(({ line, spot, cigar }) => {
        const box = standingBox(cigar);
        const sticks = t("common.sticks", { count: line.count });
        const label = [line.name, sizeText(this.hass, this.index.settings, cigar), line.box ?? sticks, spot].filter(Boolean).join(", ");
        return html`<button type="button" aria-label=${label} title=${line.name} @click=${() => navigate(this, { view: "cigar", id: line.cigarId })}>
          <span class="stand" style="height:${tallest.toFixed(1)}px">
            <span style="width:${(box.width * scale).toFixed(1)}px;height:${(box.height * scale).toFixed(1)}px">
              ${unsafeHTML(cigarSvg(cigar, { standing: true, leaf: LEAF_URL }))}
            </span>
          </span>
          <span class="name">${line.name}</span>
          <span class="count">${line.box ?? line.count}</span>
          ${spot ? html`<span class="muted spot">${spot}</span>` : nothing}
        </button>`;
      })}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        color: var(--primary-text-color);
      }
      /* As many as fit, then a next row with a shelf of its own: nothing is hidden off the side. */
      .shelf {
        display: flex;
        flex-wrap: wrap;
        row-gap: 12px;
        padding: 8px 0 4px;
      }
      button {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 1 76px;
        min-width: 0;
        padding: 0;
        border: none;
        border-radius: 0;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      button:hover .name {
        text-decoration: underline;
      }
      .stand {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        width: 100%;
        border-bottom: 4px solid var(--divider-color);
      }
      .stand svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .name {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
        max-width: 100%;
        box-sizing: border-box;
        margin-top: 6px;
        padding: 0 4px;
        font-size: 12px;
        line-height: 1.3;
        text-align: center;
        overflow-wrap: anywhere;
      }
      .spot {
        font-size: 12px;
        overflow-wrap: anywhere;
      }
      .count {
        padding: 2px 4px 0;
        font-size: 13px;
        font-weight: 500;
        text-align: center;
      }
    `,
  ];
}
define("vitola-shelf-row", VitolaShelfRow);
