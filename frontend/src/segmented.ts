import { html } from "lit";
import { prettify } from "./i18n/index.ts";

/** One-of choices as buttons; tapping the picked one again clears it when `clearable`. */
export function segmented<T extends string | number>(
  options: readonly T[],
  value: T | null | undefined,
  pick: (value: T | null) => void,
  opts: { clearable?: boolean; label?: (v: T) => string } = {},
) {
  // Pass `label` (e.g. (v) => enumLabel("cut", v)); without it the raw value is only prettified.
  const text = opts.label ?? ((v: T) => prettify(String(v)));
  const clearable = opts.clearable ?? true;
  return html`<div class="segmented" role="group">
    ${options.map(
      (o) => html`<button
        type="button"
        aria-pressed=${o === value ? "true" : "false"}
        @click=${() => pick(o === value && clearable ? null : o)}
      >
        ${text(o)}
      </button>`,
    )}
  </div>`;
}
