/**
 * Define a custom element once. After an upgrade, an already-open HA tab loads
 * the new bundle next to the old one; defining twice would throw. The tab keeps
 * the old version until it is refreshed.
 */
export function define(name: string, element: CustomElementConstructor): void {
  if (!customElements.get(name)) customElements.define(name, element);
}
