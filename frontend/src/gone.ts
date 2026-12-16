// What a stale link (an old label, a tag, a bookmark) lands on: a plain message and a way onward.

import { html } from "lit";
import { navigate } from "./nav";

export function goneCard(from: HTMLElement, title: string, text: string) {
  return html`<div class="card gone">
    <h2>${title}</h2>
    <p class="muted">${text}</p>
    <div class="row wrap">
      <button class="primary" @click=${() => navigate(from, { view: "humidors" }, true)}>All humidors</button>
      <button @click=${() => navigate(from, { view: "journal" }, true)}>Journal</button>
    </div>
  </div>`;
}
