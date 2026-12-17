// One third of a smoke: flavors from the wheel, strength, body and notes.
// Shared by the review form and the live smoke view.

import { html, css, nothing } from "lit";
import type { Index, Third, ThirdName } from "./api";
import { flavorGroupLabel, flavorLabel, t } from "./format";
import { segmented } from "./segmented";

const ONE_TO_FIVE = [1, 2, 3, 4, 5] as const;
const STRENGTH = ["reviewForm.strength1", "reviewForm.strength2", "reviewForm.strength3", "reviewForm.strength4", "reviewForm.strength5"] as const;
const BODY = ["reviewForm.body1", "reviewForm.body2", "reviewForm.body3", "reviewForm.body4", "reviewForm.body5"] as const;

/** "First third", "Second third", "Final third". */
export const thirdTitle = (third: ThirdName): string =>
  third === "first" ? t("common.thirdFirst") : third === "second" ? t("common.thirdSecond") : t("common.thirdFinal");

export const blankThird = (): Third => ({ flavors: [], strength: null, body: null, notes: "" });

export function thirdFields(index: Index, third: Third, change: (change: Partial<Third>) => void) {
  const intensity = new Map(third.flavors.map((f) => [f.tag, f.intensity]));
  const cycle = (tag: string) => {
    const next = ((intensity.get(tag) ?? 0) + 1) % 4;
    const flavors = third.flavors.filter((f) => f.tag !== tag);
    if (next) flavors.push({ tag, intensity: next });
    change({ flavors });
  };
  return html`
    <p class="muted hint">${t("reviewForm.tapHint")}</p>
    ${index.flavorGroups.map(
      ([group, tags]) => html`<div class="group">
        <span class="group-name">${flavorGroupLabel(group)}</span>
        <div class="flavors">
          ${tags.map((tag) => {
            const n = intensity.get(tag) ?? 0;
            return html`<button class="flavor level-${n}" aria-pressed=${n ? "true" : "false"} @click=${() => cycle(tag)}>
              ${flavorLabel(tag)}${n ? html`<span class="dots">${"•".repeat(n)}</span>` : nothing}
            </button>`;
          })}
        </div>
      </div>`,
    )}
    <div class="field-label">${t("reviewForm.strength")}</div>
    ${segmented(ONE_TO_FIVE, third.strength as (typeof ONE_TO_FIVE)[number] | null, (x) => change({ strength: x }), { label: (n) => t(STRENGTH[n - 1]) })}
    <div class="field-label">${t("reviewForm.body")}</div>
    ${segmented(ONE_TO_FIVE, third.body as (typeof ONE_TO_FIVE)[number] | null, (x) => change({ body: x }), { label: (n) => t(BODY[n - 1]) })}
    <label class="field spaced">
      ${t("reviewForm.notes")}
      <textarea .value=${third.notes} @input=${(e: InputEvent) => change({ notes: (e.target as HTMLTextAreaElement).value })}></textarea>
    </label>
  `;
}

export const thirdStyles = css`
  .field-label {
    font-size: 13px;
    color: var(--secondary-text-color);
    margin: 14px 0 6px;
  }
  .spaced {
    margin-top: 12px;
  }
  .hint {
    margin-top: 0;
  }
  .group {
    margin-bottom: 10px;
  }
  .group-name {
    display: block;
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-bottom: 4px;
  }
  .flavors {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .flavor {
    color: var(--primary-text-color);
    padding: 4px 12px;
    min-height: 32px;
    font-weight: 400;
  }
  .flavor.level-1 {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
    border-color: var(--primary-color);
  }
  .flavor.level-2 {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.45);
    border-color: var(--primary-color);
  }
  .flavor.level-3 {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .dots {
    margin-left: 4px;
    letter-spacing: -1px;
  }
`;
