// Holds the card bundle until Home Assistant has started. Import first: nothing after it runs before then.
//
// Home Assistant loads this bundle at the same time as itself, and while starting it replaces
// window.customElements and HTMLElement (its scoped registry polyfill). Cards defined before that are
// unknown to the new registry, and every one shows "Configuration error" until the page is reloaded.
// Its own <home-assistant> element is defined after the replacement, so that is the sign to wait for.

/** For pages without that element, such as a cast screen. */
const PATIENCE_MS = 10000;

await Promise.race([
  customElements.whenDefined("home-assistant"),
  new Promise((done) => setTimeout(done, PATIENCE_MS)),
]);

export {};
