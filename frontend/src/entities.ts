import { html } from "lit";
import type { Hass } from "./api";
import { t } from "./i18n/index.ts";

/** A <select> of entities matching `match`; keeps a linked one that has disappeared. */
export function entitySelect(
  hass: Hass,
  title: string,
  current: string | null,
  match: (entityId: string, attributes: Record<string, any>) => boolean,
  pick: (entityId: string | null) => void,
) {
  const options = Object.values(hass.states)
    .filter((s) => match(s.entity_id, s.attributes))
    .map((s) => ({ id: s.entity_id, name: (s.attributes.friendly_name as string) || s.entity_id }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (current && !options.some((o) => o.id === current)) options.unshift({ id: current, name: current });
  return html`<label class="field wide">
    ${title}
    <select @change=${(e: Event) => pick((e.target as HTMLSelectElement).value || null)}>
      <option value="" ?selected=${!current}>${t("common.none")}</option>
      ${options.map((o) => html`<option value=${o.id} ?selected=${o.id === current}>${o.name}</option>`)}
    </select>
  </label>`;
}

export const sensorOf =
  (...deviceClasses: string[]) =>
  (id: string, attributes: Record<string, any>) =>
    id.startsWith("sensor.") && deviceClasses.includes(attributes.device_class);
